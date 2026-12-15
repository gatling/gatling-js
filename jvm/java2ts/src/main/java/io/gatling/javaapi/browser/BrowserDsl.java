/*
 * Copyright 2011-2026 GatlingCorp (https://gatling.io)
 *
 * All rights reserved.
 */

package io.gatling.javaapi.browser;

import static io.gatling.javaapi.core.internal.Expressions.*;

import io.gatling.javaapi.core.ActionBuilder;
import io.gatling.javaapi.core.Session;
import java.util.function.Function;
import org.jspecify.annotations.NonNull;

/**
 * The entrypoint of the Gatling Browser DSL
 *
 * <p>Meant to be used along with {@code CoreDsl} and {@code HttpDsl} with static imports on demand.
 * The CSS and XPath locator factories are hence named {@link #cssLocator(String)} and {@link
 * #xpathLocator(String)}, as {@code css} and {@code xpath} would be ambiguous with the core checks
 * of the same name.
 */
public final class BrowserDsl {

  private BrowserDsl() {}

  // ---- protocol ----

  /** The browser protocol's builder. */
  // Patched copy: java2typescript fails on this static field's initialization (Gatling's configuration isn't
  // loaded), like MqttDsl.mqtt
  public static final BrowserProtocolBuilder browser = null;
  //    new BrowserProtocolBuilder(
  //        io.gatling.browser.Predef.browser(io.gatling.core.Predef.configuration()));

  // ---- steps ----

  /**
   * A browser step, timed as one request in the reports: {@code
   * browser("Buy").on(page.getByRole(AriaRole.BUTTON).click())}.
   *
   * @param name the step's name, expressed as a Gatling Expression Language String
   * @return a new Browser
   */
  public static @NonNull Browser browser(@NonNull String name) {
    return new Browser(new io.gatling.browser.dsl.BrowserStepBuilder(toStringExpression(name)));
  }

  /**
   * A browser step, timed as one request in the reports.
   *
   * @param name the step's name, computed from the Session
   * @return a new Browser
   */
  public static @NonNull Browser browser(@NonNull Function<Session, String> name) {
    return new Browser(
        new io.gatling.browser.dsl.BrowserStepBuilder(javaFunctionToExpression(name)));
  }

  /** The user's current page: {@code page.getByRole(AriaRole.BUTTON).click()}. */
  public static final Page page = Page.INSTANCE;

  /**
   * Assertions on a locator, like Playwright for Java's {@code assertThat}.
   *
   * @param locator the locator
   * @return the assertions
   */
  public static @NonNull LocatorAssertions assertThat(@NonNull Locator locator) {
    return new LocatorAssertions(io.gatling.browser.Predef.assertThat(locator.asScala()));
  }

  /**
   * Assertions on the page, like Playwright for Java's {@code assertThat}.
   *
   * @param page the page
   * @return the assertions
   */
  public static @NonNull PageAssertions assertThat(@NonNull Page page) {
    return new PageAssertions(io.gatling.browser.Predef.assertThat(page.asScala()));
  }

  // ---- lifecycle ----

  /**
   * Copies the browser context's cookies into the Gatling HTTP cookie jar of the same virtual user.
   *
   * @return a new ActionBuilder
   */
  public static @NonNull ActionBuilder browserExportCookiesToHttp() {
    return io.gatling.browser.Predef::browserExportCookiesToHttp;
  }

  /**
   * Closes the user's browser context (also done automatically when the user exits).
   *
   * @return a new ActionBuilder
   */
  public static @NonNull ActionBuilder browserClose() {
    return io.gatling.browser.Predef::browserClose;
  }

  /**
   * Makes the open page at {@code index} (in opening order, 0 being the first page) the current
   * one.
   *
   * @param index the page's index
   * @return a new ActionBuilder
   */
  public static @NonNull ActionBuilder browserSwitchToPage(int index) {
    return () -> io.gatling.browser.Predef.browserSwitchToPage(index);
  }

  /**
   * Closes the current page: its opener becomes the current page again.
   *
   * @return a new ActionBuilder
   */
  public static @NonNull ActionBuilder browserClosePage() {
    return io.gatling.browser.Predef::browserClosePage;
  }
}
